/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("0ea4vutploqucm5")

  // update
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "mtirs6az",
    "name": "icon",
    "type": "media",
    "required": true,
    "presentable": false,
    "unique": false,
    "options": {
      "maxSelect": 1,
      "allowDuplicate": false
    }
  }))

  // update
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "ujicfjey",
    "name": "post",
    "type": "relation",
    "required": true,
    "presentable": false,
    "unique": false,
    "options": {
      "collectionId": "szbgiml1smkwlzp",
      "cascadeDelete": false,
      "minSelect": null,
      "maxSelect": 1,
      "useTree": false,
      "filter": "",
      "displayFields": null
    }
  }))

  return dao.saveCollection(collection)
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("0ea4vutploqucm5")

  // update
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "mtirs6az",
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

  // update
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "ujicfjey",
    "name": "post",
    "type": "relation",
    "required": false,
    "presentable": false,
    "unique": false,
    "options": {
      "collectionId": "szbgiml1smkwlzp",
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
