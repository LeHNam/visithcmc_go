/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("dw9s29a6g311htk")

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

  return dao.saveCollection(collection)
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("dw9s29a6g311htk")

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

  return dao.saveCollection(collection)
})
