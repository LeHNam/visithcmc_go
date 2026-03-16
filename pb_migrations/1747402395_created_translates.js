/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const collection = new Collection({
    "id": "dw9s29a6g311htk",
    "created": "2025-05-16 13:33:14.715Z",
    "updated": "2025-05-16 13:33:14.715Z",
    "name": "translates",
    "type": "base",
    "system": false,
    "schema": [
      {
        "system": false,
        "id": "yvxxlju5",
        "name": "keyword",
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
        "id": "tuvl450m",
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
      },
      {
        "system": false,
        "id": "1vtnkqs4",
        "name": "language",
        "type": "select",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "maxSelect": 1,
          "values": [
            "en",
            "vi"
          ]
        }
      }
    ],
    "indexes": [],
    "listRule": "",
    "viewRule": "",
    "createRule": null,
    "updateRule": null,
    "deleteRule": null,
    "collection_group_id": "7gq5d4kjqmw2702",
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
  const collection = dao.findCollectionByNameOrId("dw9s29a6g311htk");

  return dao.deleteCollection(collection);
})
