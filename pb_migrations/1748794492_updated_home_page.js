/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("jzsdtc4kqom4oit")

  // update
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "nmbgizex",
    "name": "sliders",
    "type": "json",
    "required": false,
    "presentable": false,
    "unique": false,
    "options": {
      "useRepeated": true,
      "fields": [
        {
          "name": "title",
          "type": "text",
          "options": "",
          "relationId": "",
          "relationKey": ""
        },
        {
          "name": "image",
          "type": "media",
          "options": "",
          "relationId": "",
          "relationKey": ""
        },
        {
          "name": "link",
          "type": "text",
          "options": "",
          "relationId": "",
          "relationKey": ""
        }
      ],
      "limit": 0,
      "maxSize": 2000000,
      "useTable": false,
      "defaultFields": ""
    }
  }))

  return dao.saveCollection(collection)
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("jzsdtc4kqom4oit")

  // update
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "nmbgizex",
    "name": "sliders",
    "type": "json",
    "required": false,
    "presentable": false,
    "unique": false,
    "options": {
      "useRepeated": true,
      "fields": [
        {
          "name": "title",
          "type": "text",
          "options": "",
          "relationId": "",
          "relationKey": ""
        },
        {
          "name": "image",
          "type": "media",
          "options": "",
          "relationId": "",
          "relationKey": ""
        }
      ],
      "limit": 0,
      "maxSize": 2000000,
      "useTable": false,
      "defaultFields": ""
    }
  }))

  return dao.saveCollection(collection)
})
