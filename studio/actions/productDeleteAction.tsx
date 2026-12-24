import {useState} from 'react'
import {useClient, useDocumentOperation, type DocumentActionComponent} from 'sanity'

type ReferencingDocument = {
  _id: string
  _rev: string
  _type: string
  relatedProducts?: Array<{
    _key?: string
    _ref?: string
    _type?: string
  }>
}

async function removeProductRecommendations(
  client: ReturnType<typeof useClient>,
  productId: string,
) {
  const referencingDocuments = await client.fetch<ReferencingDocument[]>(
    '*[references($productId)]{_id, _rev, _type, relatedProducts}',
    {productId},
  )

  const unsupportedReferences = referencingDocuments.filter(
    (document) =>
      document._type !== 'product' ||
      !document.relatedProducts?.some((reference) => reference._ref === productId),
  )

  if (unsupportedReferences.length > 0) {
    throw new Error(
      `This product is referenced by documents that cannot be cleaned automatically: ${unsupportedReferences
        .map((document) => document._id)
        .join(', ')}`,
    )
  }

  if (referencingDocuments.length === 0) return

  const transaction = client.transaction()

  for (const document of referencingDocuments) {
    transaction.patch(document._id, (patch) =>
      patch.ifRevisionId(document._rev).set({
        relatedProducts: document.relatedProducts?.filter(
          (reference) => reference._ref !== productId,
        ),
      }),
    )
  }

  await transaction.commit()
}

export const ProductDeleteAction: DocumentActionComponent = (props) => {
  const client = useClient({apiVersion: '2025-02-19'}).withConfig({perspective: 'raw'})
  const deleteOperation = useDocumentOperation(props.id, props.type)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)

  const deleteProduct = async () => {
    setIsDeleting(true)
    setError(null)

    try {
      await removeProductRecommendations(client, props.id)
      deleteOperation.delete.execute()
      props.onComplete()
    } catch (deleteError) {
      setError(
        deleteError instanceof Error
          ? deleteError.message
          : 'An unexpected error occurred while deleting the product.',
      )
    } finally {
      setIsDeleting(false)
    }
  }

  return {
    label: 'Delete',
    tone: 'critical',
    disabled: Boolean(deleteOperation.delete.disabled) || isDeleting,
    onHandle: () => setDialogOpen(true),
    dialog:
      dialogOpen &&
      (error
        ? {
            type: 'dialog',
            header: 'Could not delete product',
            content: <p>{error}</p>,
            onClose: () => {
              setError(null)
              setDialogOpen(false)
            },
          }
        : {
            type: 'confirm',
            tone: 'critical',
            message:
              'Delete this product? It will also be removed from other products’ recommendations.',
            confirmButtonText: 'Delete product',
            onConfirm: () => void deleteProduct(),
            onCancel: () => setDialogOpen(false),
          }),
  }
}
