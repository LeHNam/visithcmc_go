/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const collection = new Collection({
    "id": "jw4ulcwsnkb9d70",
    "created": "2024-12-27 10:40:03.163Z",
    "updated": "2024-12-27 10:40:03.163Z",
    "name": "events",
    "type": "base",
    "system": false,
    "schema": [
      {
        "system": false,
        "id": "ghst6d7y",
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
        "id": "tq9k2vmc",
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
        "id": "u57mnxdn",
        "name": "date",
        "type": "date",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "min": "",
          "max": "",
          "unlimited": false
        }
      },
      {
        "system": false,
        "id": "pvjsraai",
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
        "id": "tkdfmctj",
        "name": "content",
        "type": "editor",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "convertUrls": false,
          "variables": null
        }
      },
      {
        "system": false,
        "id": "6uxs3iyq",
        "name": "image",
        "type": "media",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "maxSelect": 1,
          "allowDuplicate": false
        }
      }
    ],
    "indexes": [
      "CREATE UNIQUE INDEX `idx_z6HCqhn` ON `events` (`slug`)"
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
  const collection = dao.findCollectionByNameOrId("jw4ulcwsnkb9d70");

  return dao.deleteCollection(collection);
})
