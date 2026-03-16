/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("jzsdtc4kqom4oit")

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "qxcuyx2i",
    "name": "partners_title",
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

  return dao.saveCollection(collection)
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("jzsdtc4kqom4oit")

  // remove
  collection.schema.removeField("qxcuyx2i")

  return dao.saveCollection(collection)
})
