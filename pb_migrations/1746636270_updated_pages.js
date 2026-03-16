/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("xiveo85hvn440zw")

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "jwxcmgny",
    "name": "gallery",
    "type": "media",
    "required": false,
    "presentable": false,
    "unique": false,
    "options": {
      "maxSelect": 99,
      "allowDuplicate": false
    }
  }))

  return dao.saveCollection(collection)
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("xiveo85hvn440zw")

  // remove
  collection.schema.removeField("jwxcmgny")

  return dao.saveCollection(collection)
})
