/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("y8qrk94bvp35367")

  // remove
  collection.schema.removeField("nfsyr0zi")

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "nlkygpzz",
    "name": "intruction_image",
    "type": "media",
    "required": false,
    "presentable": false,
    "unique": false,
    "options": {
      "maxSelect": 1,
      "allowDuplicate": false
    }
  }))

  return dao.saveCollection(collection)
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("y8qrk94bvp35367")

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "nfsyr0zi",
    "name": "intruction_image",
    "type": "text",
    "required": false,
    "presentable": false,
    "unique": false,
    "options": {
      "min": null,
      "max": null,
      "pattern": ""
    }
  }))

  // remove
  collection.schema.removeField("nlkygpzz")

  return dao.saveCollection(collection)
})
