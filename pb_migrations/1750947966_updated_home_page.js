/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("jzsdtc4kqom4oit")

  // update
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "y3njxfja",
    "name": "welcome_numbers",
    "type": "json",
    "required": false,
    "presentable": false,
    "unique": false,
    "options": {
      "useRepeated": true,
      "fields": [
        {
          "name": "name",
          "type": "text",
          "options": "",
          "relationId": "",
          "relationKey": ""
        },
        {
          "name": "number",
          "type": "text",
          "options": "",
          "relationId": "",
          "relationKey": ""
        },
        {
          "name": "icon",
          "type": "media",
          "options": "",
          "relationId": "",
          "relationKey": ""
        }
      ],
      "limit": 3,
      "maxSize": 2000000,
      "useTable": false,
      "defaultFields": "Vận động viên|0\nQuốc gia và vùng lãnh thổ|0\ntỷ đồng được quyên góp cho các quỹ từ thiện|0"
    }
  }))

  return dao.saveCollection(collection)
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("jzsdtc4kqom4oit")

  // update
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "y3njxfja",
    "name": "welcome_numbers",
    "type": "json",
    "required": false,
    "presentable": false,
    "unique": false,
    "options": {
      "useRepeated": true,
      "fields": [
        {
          "name": "name",
          "type": "text",
          "options": "",
          "relationId": "",
          "relationKey": ""
        },
        {
          "name": "number",
          "type": "text",
          "options": "",
          "relationId": "",
          "relationKey": ""
        }
      ],
      "limit": 3,
      "maxSize": 2000000,
      "useTable": false,
      "defaultFields": "Vận động viên|0\nQuốc gia và vùng lãnh thổ|0\ntỷ đồng được quyên góp cho các quỹ từ thiện|0"
    }
  }))

  return dao.saveCollection(collection)
})
