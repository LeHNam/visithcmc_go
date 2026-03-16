/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("szbgiml1smkwlzp")

  // remove
  collection.schema.removeField("1k539fmx")

  // remove
  collection.schema.removeField("oywbkpef")

  return dao.saveCollection(collection)
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("szbgiml1smkwlzp")

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "1k539fmx",
    "name": "services",
    "type": "relation",
    "required": false,
    "presentable": false,
    "unique": false,
    "options": {
      "collectionId": "3re1px1q6ymozve",
      "cascadeDelete": false,
      "minSelect": null,
      "maxSelect": null,
      "useTree": true,
      "filter": "",
      "displayFields": null
    }
  }))

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "oywbkpef",
    "name": "attachment",
    "type": "file",
    "required": false,
    "presentable": false,
    "unique": false,
    "options": {
      "mimeTypes": [],
      "thumbs": [],
      "maxSelect": 1,
      "maxSize": 5242880,
      "protected": false
    }
  }))

  return dao.saveCollection(collection)
})
