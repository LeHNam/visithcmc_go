/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("jzsdtc4kqom4oit")

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "wifw1lqv",
    "name": "welcome_image",
    "type": "media",
    "required": false,
    "presentable": false,
    "unique": false,
    "options": {
      "maxSelect": 1,
      "allowDuplicate": false
    }
  }))

  // add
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
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("jzsdtc4kqom4oit")

  // remove
  collection.schema.removeField("wifw1lqv")

  // remove
  collection.schema.removeField("y3njxfja")

  return dao.saveCollection(collection)
})
