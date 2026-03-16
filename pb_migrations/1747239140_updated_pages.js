/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("xiveo85hvn440zw")

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "4i8xs3qr",
    "name": "partner_banner",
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
  const collection = dao.findCollectionByNameOrId("xiveo85hvn440zw")

  // remove
  collection.schema.removeField("4i8xs3qr")

  return dao.saveCollection(collection)
})
