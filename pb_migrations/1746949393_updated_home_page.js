/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("jzsdtc4kqom4oit")

  collection.options = {
    "customFilters": null,
    "editableFields": null,
    "hiddenFields": [],
    "hook": {
      "enabled": false,
      "url": ""
    },
    "prefix": "",
    "tableDisplayFields": [],
    "useCaptcha": false,
    "useLocale": true,
    "useRelationTab": false,
    "useViewMode": false
  }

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
          "name": "name",
          "type": "text",
          "options": "",
          "relationId": "",
          "relationKey": ""
        },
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

  return dao.saveCollection(collection)
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("jzsdtc4kqom4oit")

  collection.options = {
    "customFilters": null,
    "editableFields": null,
    "hiddenFields": [],
    "prefix": "",
    "tableDisplayFields": [],
    "useCaptcha": false,
    "useLocale": true,
    "useRelationTab": false,
    "useViewMode": false
  }

  // remove
  collection.schema.removeField("dy2g9a1q")

  return dao.saveCollection(collection)
})
