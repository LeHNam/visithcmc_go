/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("y8qrk94bvp35367")

  // update
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "m4z1o65h",
    "name": "qna",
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
          "name": "description",
          "type": "editor",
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
  const collection = dao.findCollectionByNameOrId("y8qrk94bvp35367")

  // update
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "m4z1o65h",
    "name": "qna",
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
          "name": "description",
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
})
