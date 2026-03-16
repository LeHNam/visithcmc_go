/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("t5m9b9697v76y46")

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "fovrlo9v",
    "name": "gallery",
    "type": "media",
    "required": true,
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
  const collection = dao.findCollectionByNameOrId("t5m9b9697v76y46")

  // remove
  collection.schema.removeField("fovrlo9v")

  return dao.saveCollection(collection)
})
