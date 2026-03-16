/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("0ea4vutploqucm5")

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
    "useLocale": true,
    "useRelationTab": false,
    "useViewMode": false
  }

  return dao.saveCollection(collection)
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("0ea4vutploqucm5")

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
    "useLocale": false,
    "useRelationTab": false,
    "useViewMode": false
  }

  return dao.saveCollection(collection)
})
