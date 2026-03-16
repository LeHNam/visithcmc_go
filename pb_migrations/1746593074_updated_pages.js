/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("xiveo85hvn440zw")

  collection.options = {
    "customFilters": [],
    "editableFields": null,
    "hiddenFields": [],
    "hook": {
      "enabled": false,
      "url": ""
    },
    "prefix": "",
    "tableDisplayFields": [],
    "useCaptcha": false,
    "useLocale": false,
    "useRelationTab": false,
    "useViewMode": false
  }

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "ifatsm2m",
    "name": "links",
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
          "name": "link",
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
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("xiveo85hvn440zw")

  collection.options = {
    "customFilters": [],
    "editableFields": null,
    "hiddenFields": [],
    "prefix": "",
    "tableDisplayFields": [],
    "useCaptcha": false,
    "useLocale": false,
    "useRelationTab": false,
    "useViewMode": false
  }

  // remove
  collection.schema.removeField("ifatsm2m")

  return dao.saveCollection(collection)
})
