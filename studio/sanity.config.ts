import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'
import {ProductDeleteAction} from './actions/productDeleteAction'

export default defineConfig({
  name: 'default',
  title: 'guru-bulbs',

  projectId: 'vdlf8k9d',
  dataset: 'production',

  plugins: [structureTool(), visionTool()],

  document: {
    actions: (prev, context) =>
      context.schemaType === 'product'
        ? prev.map((action) => (action.action === 'delete' ? ProductDeleteAction : action))
        : prev,
  },

  schema: {
    types: schemaTypes,
  },
})
