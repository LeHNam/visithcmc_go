/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("8oevuhz2wiiazm6")

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "jp6tyidu",
    "name": "featured",
    "type": "bool",
    "required": false,
    "presentable": false,
    "unique": false,
    "options": {}
  }))

  return dao.saveCollection(collection)
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("8oevuhz2wiiazm6")

  // remove
  collection.schema.removeField("jp6tyidu")

  return dao.saveCollection(collection)
})
