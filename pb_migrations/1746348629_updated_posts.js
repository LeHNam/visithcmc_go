/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("szbgiml1smkwlzp")

  // update
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "3gqabvlb",
    "name": "content",
    "type": "editor",
    "required": true,
    "presentable": false,
    "unique": false,
    "options": {
      "convertUrls": false,
      "variables": null,
      "useNewEditor": false
    }
  }))

  return dao.saveCollection(collection)
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("szbgiml1smkwlzp")

  // update
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "3gqabvlb",
    "name": "content",
    "type": "editor",
    "required": true,
    "presentable": false,
    "unique": false,
    "options": {
      "convertUrls": false,
      "variables": null,
      "useNewEditor": true
    }
  }))

  return dao.saveCollection(collection)
})
