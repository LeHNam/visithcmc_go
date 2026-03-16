/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const collection = new Collection({
    "id": "xiveo85hvn440zw",
    "created": "2024-12-25 08:30:28.263Z",
    "updated": "2024-12-25 08:30:28.263Z",
    "name": "pages",
    "type": "base",
    "system": false,
    "schema": [
      {
        "system": false,
        "id": "rc5qecgy",
        "name": "name",
        "type": "text",
        "required": true,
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
        "id": "ktrxer8u",
        "name": "slug",
        "type": "uid",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "attachedField": "name",
          "max": 5,
          "prefix": ""
        }
      },
      {
        "system": false,
        "id": "dktbblex",
        "name": "description",
        "type": "text",
        "required": true,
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
        "id": "61hpfodf",
        "name": "content",
        "type": "editor",
        "required": true,
        "presentable": false,
        "unique": false,
        "options": {
          "convertUrls": false,
          "variables": []
        }
      },
      {
        "system": false,
        "id": "u9jiswgv",
        "name": "image",
        "type": "media",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "maxSelect": 1,
          "allowDuplicate": false
        }
      },
      {
        "system": false,
        "id": "bym1rb3i",
        "name": "seo",
        "type": "json",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "useRepeated": false,
          "fields": null,
          "limit": 0,
          "maxSize": 2000000,
          "useTable": false,
          "defaultFields": ""
        }
      }
    ],
    "indexes": [
      "CREATE UNIQUE INDEX `idx_Ppg4uCj` ON `pages` (`slug`)"
    ],
    "listRule": "",
    "viewRule": "",
    "createRule": null,
    "updateRule": null,
    "deleteRule": null,
    "collection_group_id": "yqr3niwd1842759",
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
  const collection = dao.findCollectionByNameOrId("xiveo85hvn440zw");

  return dao.deleteCollection(collection);
})
