/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("jzsdtc4kqom4oit")

  // update
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "qvbr78f3",
    "name": "culture_category",
    "type": "relation",
    "required": false,
    "presentable": false,
    "unique": false,
    "options": {
      "collectionId": "8oevuhz2wiiazm6",
      "cascadeDelete": false,
      "minSelect": null,
      "maxSelect": 1,
      "useTree": false,
      "filter": "parent = null",
      "displayFields": null
    }
  }))

  return dao.saveCollection(collection)
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("jzsdtc4kqom4oit")

  // update
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "qvbr78f3",
    "name": "culture_category",
    "type": "relation",
    "required": false,
    "presentable": false,
    "unique": false,
    "options": {
      "collectionId": "8oevuhz2wiiazm6",
      "cascadeDelete": false,
      "minSelect": null,
      "maxSelect": 1,
      "useTree": false,
      "filter": "",
      "displayFields": null
    }
  }))

  return dao.saveCollection(collection)
})
