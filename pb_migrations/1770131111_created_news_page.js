/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const collection = new Collection({
    "id": "ztsmydgd93164bb",
    "created": "2026-02-03 15:05:11.670Z",
    "updated": "2026-02-03 15:05:11.670Z",
    "name": "news_page",
    "type": "single",
    "system": false,
    "schema": [
      {
        "system": false,
        "id": "dqoljqok",
        "name": "tourism",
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
      },
      {
        "system": false,
        "id": "pyqqbukl",
        "name": "about_hcmc",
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
    "listRule": null,
    "viewRule": null,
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
  const collection = dao.findCollectionByNameOrId("ztsmydgd93164bb");

  return dao.deleteCollection(collection);
})
