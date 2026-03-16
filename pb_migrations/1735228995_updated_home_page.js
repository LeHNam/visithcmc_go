/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("jzsdtc4kqom4oit")

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "dkph1klt",
    "name": "welcome_title",
    "type": "json",
    "required": false,
    "presentable": false,
    "unique": false,
    "options": {
      "useRepeated": true,
      "fields": [
        {
          "name": "line_1",
          "type": "text",
          "options": "",
          "relationId": "",
          "relationKey": ""
        },
        {
          "name": "line_2",
          "type": "text",
          "options": "",
          "relationId": "",
          "relationKey": ""
        },
        {
          "name": "line_3",
          "type": "text",
          "options": "",
          "relationId": "",
          "relationKey": ""
        }
      ],
      "limit": 1,
      "maxSize": 2000000,
      "useTable": false,
      "defaultFields": ""
    }
  }))

  return dao.saveCollection(collection)
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("jzsdtc4kqom4oit")

  // remove
  collection.schema.removeField("dkph1klt")

  return dao.saveCollection(collection)
})
