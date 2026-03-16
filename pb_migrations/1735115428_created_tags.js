/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const collection = new Collection({
    "id": "e2akl58r78pmd0n",
    "created": "2024-12-25 08:30:28.263Z",
    "updated": "2024-12-25 08:30:28.263Z",
    "name": "tags",
    "type": "base",
    "system": false,
    "schema": [
      {
        "system": false,
        "id": "yt42lkl4",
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
        "id": "7nmlzt8r",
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
      }
    ],
    "indexes": [
      "CREATE UNIQUE INDEX `idx_D9TiF1y` ON `tags` (`slug`)"
    ],
    "listRule": "",
    "viewRule": "",
    "createRule": null,
    "updateRule": null,
    "deleteRule": null,
    "collection_group_id": "va260d5xoz05lxq",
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
  const collection = dao.findCollectionByNameOrId("e2akl58r78pmd0n");

  return dao.deleteCollection(collection);
})
