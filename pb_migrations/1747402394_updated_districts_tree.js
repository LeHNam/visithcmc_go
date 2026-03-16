/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("ljpc0o6xw0hedr2")

  collection.options = {
    "customFilters": null,
    "editableFields": [
      "description",
      "english_description"
    ],
    "hiddenFields": [
      "order"
    ],
    "hook": {
      "enabled": false,
      "url": ""
    },
    "prefix": "",
    "tableDisplayFields": [
      "name",
      "uid"
    ],
    "useCaptcha": false,
    "useLocale": false,
    "useRelationTab": false,
    "useViewMode": true
  }

  return dao.saveCollection(collection)
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("ljpc0o6xw0hedr2")

  collection.options = {
    "customFilters": {
      "filter": "",
      "name": ""
    },
    "editableFields": [
      "description",
      "english_description"
    ],
    "hiddenFields": [
      "order"
    ],
    "prefix": "",
    "tableDisplayFields": [
      "name",
      "uid"
    ],
    "useCaptcha": false,
    "useLocale": false,
    "useRelationTab": false,
    "useViewMode": true
  }

  return dao.saveCollection(collection)
})
