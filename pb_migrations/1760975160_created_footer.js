/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const collection = new Collection({
    "id": "osseoee9vtzy3wd",
    "created": "2025-10-20 15:46:00.055Z",
    "updated": "2025-10-20 15:46:00.055Z",
    "name": "footer",
    "type": "single",
    "system": false,
    "schema": [
      {
        "system": false,
        "id": "bdzw44oy",
        "name": "information",
        "type": "editor",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "convertUrls": false,
          "variables": null,
          "useNewEditor": false
        }
      }
    ],
    "indexes": [],
    "listRule": "",
    "viewRule": "",
    "createRule": null,
    "updateRule": null,
    "deleteRule": null,
    "collection_group_id": "34u9yt5o8bx2lnw",
    "options": {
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
    },
    "triggers": {
      "afterCreated": {
        "body": "<p>Hello,</p>\n<p>You have a new message from {APP_NAME}.</p>"
      }
    },
    "rearrange": {}
  });

  return Dao(db).saveCollection(collection);
}, (db) => {
  const dao = new Dao(db);
  const collection = dao.findCollectionByNameOrId("osseoee9vtzy3wd");

  return dao.deleteCollection(collection);
})
