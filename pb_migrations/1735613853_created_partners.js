/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const collection = new Collection({
    "id": "9wfi8svuds3u12z",
    "created": "2024-12-31 02:57:33.206Z",
    "updated": "2024-12-31 02:57:33.206Z",
    "name": "partners",
    "type": "base",
    "system": false,
    "schema": [
      {
        "system": false,
        "id": "r0xxmmmz",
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
        "id": "ovntowvq",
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
        "id": "dnnxcelw",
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
        "id": "gd42abj2",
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
      "CREATE UNIQUE INDEX `idx_j3HsuI8` ON `partners` (`slug`)"
    ],
    "listRule": "",
    "viewRule": "",
    "createRule": null,
    "updateRule": null,
    "deleteRule": null,
    "collection_group_id": "gotz2zzsp6vufhy",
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
  const collection = dao.findCollectionByNameOrId("9wfi8svuds3u12z");

  return dao.deleteCollection(collection);
})
