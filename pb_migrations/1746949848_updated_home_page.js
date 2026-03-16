/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("jzsdtc4kqom4oit")

  // remove
  collection.schema.removeField("dy2g9a1q")

  // add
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
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("jzsdtc4kqom4oit")

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "dy2g9a1q",
    "name": "cultures",
    "type": "json",
    "required": false,
    "presentable": false,
    "unique": false,
    "options": {
      "useRepeated": true,
      "fields": [
        {
          "name": "category",
          "type": "relation",
          "options": "",
          "relationId": "8oevuhz2wiiazm6",
          "relationKey": ""
        }
      ],
      "limit": 0,
      "maxSize": 2000000,
      "useTable": false,
      "defaultFields": ""
    }
  }))

  // remove
  collection.schema.removeField("qvbr78f3")

  return dao.saveCollection(collection)
})
