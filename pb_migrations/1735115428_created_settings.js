/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const collection = new Collection({
    "id": "jbv5trzt2ixa7lf",
    "created": "2024-12-25 08:30:28.262Z",
    "updated": "2024-12-25 08:30:28.262Z",
    "name": "settings",
    "type": "base",
    "system": false,
    "schema": [
      {
        "system": false,
        "id": "xyi9zlov",
        "name": "key",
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
        "id": "gghjkzow",
        "name": "value",
        "type": "text",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "min": null,
          "max": null,
          "pattern": ""
        }
      }
    ],
    "indexes": [
      "CREATE UNIQUE INDEX `idx_uxDovhR` ON `settings` (`key`)"
    ],
    "listRule": "",
    "viewRule": "",
    "createRule": null,
    "updateRule": null,
    "deleteRule": null,
    "collection_group_id": "",
    "options": {
      "customFilters": {
        "filter": "",
        "name": ""
      },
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
}, (db) => {
  const dao = new Dao(db);
  const collection = dao.findCollectionByNameOrId("jbv5trzt2ixa7lf");

  return dao.deleteCollection(collection);
})
