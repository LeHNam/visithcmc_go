/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("8oevuhz2wiiazm6")

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "c5mkmoax",
    "name": "active_image",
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
  const collection = dao.findCollectionByNameOrId("8oevuhz2wiiazm6")

  // remove
  collection.schema.removeField("c5mkmoax")

  return dao.saveCollection(collection)
})
