/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const collection = new Collection({
    "id": "ljpc0o6xw0hedr2",
    "created": "2025-01-08 02:58:52.944Z",
    "updated": "2025-01-08 02:58:52.944Z",
    "name": "districts",
    "type": "base",
    "system": false,
    "schema": [
      {
        "system": false,
        "id": "n6lvl804",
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
        "id": "6kvzr0zc",
        "name": "uid",
        "type": "uid",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "attachedField": "",
          "max": 0,
          "prefix": ""
        }
      },
      {
        "system": false,
        "id": "izoprkye",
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
      }
    ],
    "indexes": [],
    "listRule": null,
    "viewRule": null,
    "createRule": null,
    "updateRule": null,
    "deleteRule": null,
    "collection_group_id": "17z2x24jc99o3ez",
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
  const collection = dao.findCollectionByNameOrId("ljpc0o6xw0hedr2");

  return dao.deleteCollection(collection);
})
