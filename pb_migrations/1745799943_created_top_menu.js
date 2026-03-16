/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const collection = new Collection({
    "id": "7xpfaalq7hlim80",
    "created": "2025-04-28 00:25:43.552Z",
    "updated": "2025-04-28 00:25:43.552Z",
    "name": "top_menu",
    "type": "base",
    "system": false,
    "schema": [
      {
        "system": false,
        "id": "bacpcjqi",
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
        "id": "1yxhi2bq",
        "name": "page",
        "type": "relation",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "collectionId": "xiveo85hvn440zw",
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
        "id": "ytuugx28",
        "name": "url",
        "type": "url",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "exceptDomains": null,
          "onlyDomains": null,
          "prefix": ""
        }
      }
    ],
    "indexes": [],
    "listRule": "",
    "viewRule": "",
    "createRule": null,
    "updateRule": null,
    "deleteRule": null,
    "collection_group_id": "5500jfvxh0qaa70",
    "options": {
      "customFilters": [],
      "editableFields": null,
      "hiddenFields": [],
      "prefix": "",
      "tableDisplayFields": [],
      "useCaptcha": false,
      "useLocale": true,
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
  const collection = dao.findCollectionByNameOrId("7xpfaalq7hlim80");

  return dao.deleteCollection(collection);
})
