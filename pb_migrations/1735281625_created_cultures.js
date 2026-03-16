/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const collection = new Collection({
    "id": "zzpra2h17fhy3ex",
    "created": "2024-12-27 06:40:25.685Z",
    "updated": "2024-12-27 06:40:25.685Z",
    "name": "cultures",
    "type": "base",
    "system": false,
    "schema": [
      {
        "system": false,
        "id": "fjg3tkms",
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
        "id": "7icztajg",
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
        "id": "w4dof2lq",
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
        "id": "vug4zblo",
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
        "id": "zcjhxowh",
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
        "id": "66fvzpv6",
        "name": "category",
        "type": "select",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "maxSelect": 1,
          "values": [
            "vhls",
            "amthuc",
            "muasam",
            "giaitri",
            "thiennhien"
          ]
        }
      }
    ],
    "indexes": [
      "CREATE UNIQUE INDEX `idx_q5BySF3` ON `cultures` (`slug`)"
    ],
    "listRule": null,
    "viewRule": null,
    "createRule": null,
    "updateRule": null,
    "deleteRule": null,
    "collection_group_id": "0yn4lbtb48x45cc",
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
  const collection = dao.findCollectionByNameOrId("zzpra2h17fhy3ex");

  return dao.deleteCollection(collection);
})
