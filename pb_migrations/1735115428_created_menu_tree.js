/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const collection = new Collection({
    "id": "jtspkqgq9s4w2h4",
    "created": "2024-12-25 08:30:28.262Z",
    "updated": "2024-12-25 08:30:28.262Z",
    "name": "menu_tree",
    "type": "base",
    "system": false,
    "schema": [
      {
        "system": false,
        "id": "rnzupgzo",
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
        "id": "nk4eq4d1",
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
      },
      {
        "system": false,
        "id": "qhjfaovq",
        "name": "parent",
        "type": "relation",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "collectionId": "jtspkqgq9s4w2h4",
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
        "id": "mjpsigfj",
        "name": "link",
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
        "id": "hxynlsag",
        "name": "service",
        "type": "relation",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "collectionId": "3re1px1q6ymozve",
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
        "id": "mzhjxe0k",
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
      }
    ],
    "indexes": [],
    "listRule": "",
    "viewRule": "",
    "createRule": null,
    "updateRule": null,
    "deleteRule": null,
    "collection_group_id": "1ltsfae5n1wkjzz",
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
  const collection = dao.findCollectionByNameOrId("jtspkqgq9s4w2h4");

  return dao.deleteCollection(collection);
})
