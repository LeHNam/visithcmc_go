/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const collection = new Collection({
    "id": "h8qhj65u394pwwz",
    "created": "2024-12-26 14:09:15.401Z",
    "updated": "2024-12-26 14:09:15.401Z",
    "name": "banners_tree",
    "type": "base",
    "system": false,
    "schema": [
      {
        "system": false,
        "id": "1zovd7b5",
        "name": "post",
        "type": "relation",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "collectionId": "szbgiml1smkwlzp",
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
        "id": "tc8rvxjw",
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
        "id": "ovectrgn",
        "name": "order",
        "type": "number",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "min": null,
          "max": null,
          "noDecimal": false
        }
      }
    ],
    "indexes": [],
    "listRule": null,
    "viewRule": null,
    "createRule": null,
    "updateRule": null,
    "deleteRule": null,
    "collection_group_id": "34u9yt5o8bx2lnw",
    "options": {
      "customFilters": {
        "filter": "",
        "name": ""
      },
      "editableFields": null,
      "hiddenFields": [
        "order"
      ],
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
  const collection = dao.findCollectionByNameOrId("h8qhj65u394pwwz");

  return dao.deleteCollection(collection);
})
