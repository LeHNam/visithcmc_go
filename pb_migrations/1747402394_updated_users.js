/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("_pb_users_auth_")

  collection.options = {
    "allowEmailAuth": true,
    "allowOAuth2Auth": true,
    "allowUsernameAuth": true,
    "customFilters": null,
    "editableFields": null,
    "exceptEmailDomains": null,
    "hiddenFields": null,
    "hook": {
      "enabled": false,
      "url": ""
    },
    "manageRule": null,
    "minPasswordLength": 8,
    "onlyEmailDomains": null,
    "onlyVerified": false,
    "prefix": "",
    "requireEmail": false,
    "tableDisplayFields": null,
    "useCaptcha": false,
    "useLocale": false,
    "useRelationTab": false,
    "useViewMode": false
  }

  return dao.saveCollection(collection)
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("_pb_users_auth_")

  collection.options = {
    "allowEmailAuth": true,
    "allowOAuth2Auth": true,
    "allowUsernameAuth": true,
    "customFilters": {
      "filter": "",
      "name": ""
    },
    "editableFields": null,
    "exceptEmailDomains": null,
    "hiddenFields": null,
    "manageRule": null,
    "minPasswordLength": 8,
    "onlyEmailDomains": null,
    "onlyVerified": false,
    "prefix": "",
    "requireEmail": false,
    "tableDisplayFields": null,
    "useCaptcha": false,
    "useLocale": false,
    "useRelationTab": false,
    "useViewMode": false
  }

  return dao.saveCollection(collection)
})
