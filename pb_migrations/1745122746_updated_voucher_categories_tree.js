/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("b2xu08hsk2y3qyw")

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "902jw5jy",
    "name": "icon",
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
  const collection = dao.findCollectionByNameOrId("b2xu08hsk2y3qyw")

  // remove
  collection.schema.removeField("902jw5jy")

  return dao.saveCollection(collection)
})
