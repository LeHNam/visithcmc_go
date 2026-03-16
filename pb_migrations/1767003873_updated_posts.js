/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("szbgiml1smkwlzp")

  // update
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "alh35oco",
    "name": "categories",
    "type": "relation",
    "required": true,
    "presentable": false,
    "unique": false,
    "options": {
      "collectionId": "8oevuhz2wiiazm6",
      "cascadeDelete": false,
      "minSelect": null,
      "maxSelect": 1,
      "useTree": true,
      "filter": "",
      "displayFields": null
    }
  }))

  return dao.saveCollection(collection)
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("szbgiml1smkwlzp")

  // update
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "alh35oco",
    "name": "categories",
    "type": "relation",
    "required": true,
    "presentable": false,
    "unique": false,
    "options": {
      "collectionId": "8oevuhz2wiiazm6",
      "cascadeDelete": false,
      "minSelect": null,
      "maxSelect": null,
      "useTree": true,
      "filter": "",
      "displayFields": null
    }
  }))

  return dao.saveCollection(collection)
})
