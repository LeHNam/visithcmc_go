/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("t5m9b9697v76y46")

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "lc9mw4ww",
    "name": "image",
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
  const collection = dao.findCollectionByNameOrId("t5m9b9697v76y46")

  // remove
  collection.schema.removeField("lc9mw4ww")

  return dao.saveCollection(collection)
})
