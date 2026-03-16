/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db);
  const collection = dao.findCollectionByNameOrId("px6vtipjs1tpvxv");

  return dao.deleteCollection(collection);
}, (db) => {
  const collection = new Collection({
    "id": "px6vtipjs1tpvxv",
    "created": "2025-04-27 04:56:48.124Z",
    "updated": "2025-04-27 04:56:48.124Z",
    "name": "discover_page",
    "type": "base",
    "system": false,
    "schema": [
      {
        "system": false,
        "id": "qtpq1ahx",
        "name": "name",
        "type": "text",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "min": null,
          "max": null,
          "pattern": ""
        }
      },
      {
        "system": false,
        "id": "25cck1q1",
        "name": "blog_category",
        "type": "relation",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "collectionId": "8oevuhz2wiiazm6",
          "cascadeDelete": false,
          "minSelect": null,
          "maxSelect": 1,
          "useTree": false,
          "filter": "",
          "displayFields": null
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
})
