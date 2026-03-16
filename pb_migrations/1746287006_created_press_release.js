/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const collection = new Collection({
    "id": "mxwyd46l3qfh2q1",
    "created": "2025-05-03 15:43:26.785Z",
    "updated": "2025-05-03 15:43:26.785Z",
    "name": "press_release",
    "type": "base",
    "system": false,
    "schema": [
      {
        "system": false,
        "id": "8kby54bx",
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
        "id": "y7t1fvub",
        "name": "slug",
        "type": "uid",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "attachedField": "name",
          "max": 0,
          "prefix": ""
        }
      },
      {
        "system": false,
        "id": "xcyht4qu",
        "name": "description",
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
        "id": "uonqgkgh",
        "name": "posts",
        "type": "relation",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "collectionId": "szbgiml1smkwlzp",
          "cascadeDelete": false,
          "minSelect": null,
          "maxSelect": null,
          "useTree": false,
          "filter": "",
          "displayFields": null
        }
      }
    ],
    "indexes": [
      "CREATE UNIQUE INDEX `idx_QeuMWJY` ON `press_release` (`slug`)"
    ],
    "listRule": "",
    "viewRule": "",
    "createRule": null,
    "updateRule": null,
    "deleteRule": null,
    "collection_group_id": "08moi6xuvroq77o",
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
}, (db) => {
  const dao = new Dao(db);
  const collection = dao.findCollectionByNameOrId("mxwyd46l3qfh2q1");

  return dao.deleteCollection(collection);
})
