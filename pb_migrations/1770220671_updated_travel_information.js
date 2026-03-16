/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("0ea4vutploqucm5")

  // add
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
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("0ea4vutploqucm5")

  // remove
  collection.schema.removeField("ujicfjey")

  return dao.saveCollection(collection)
})
