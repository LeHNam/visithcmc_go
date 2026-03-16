/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const collection = new Collection({
    "id": "szbgiml1smkwlzp",
    "created": "2024-12-25 08:30:28.262Z",
    "updated": "2024-12-25 08:30:28.262Z",
    "name": "posts",
    "type": "base",
    "system": false,
    "schema": [
      {
        "system": false,
        "id": "0pzljhmi",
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
        "id": "zvrnagfj",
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
        "id": "ham1ptq9",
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
        "id": "3gqabvlb",
        "name": "content",
        "type": "editor",
        "required": true,
        "presentable": false,
        "unique": false,
        "options": {
          "convertUrls": false,
          "variables": null
        }
      },
      {
        "system": false,
        "id": "nq2ule0w",
        "name": "image",
        "type": "media",
        "required": true,
        "presentable": false,
        "unique": false,
        "options": {
          "maxSelect": 1,
          "allowDuplicate": false
        }
      },
      {
        "system": false,
        "id": "bde26jhq",
        "name": "featured",
        "type": "bool",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {}
      },
      {
        "system": false,
        "id": "alh35oco",
        "name": "categories",
        "type": "relation",
        "required": true,
        "presentable": false,
        "unique": false,
        "options": {
          "collectionId": "8oevuhz2wiiazm6",
          "cascadeDelete": false,
          "minSelect": null,
          "maxSelect": null,
          "useTree": true,
          "filter": "",
          "displayFields": null
        }
      },
      {
        "system": false,
        "id": "op25vrp2",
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
      },
      {
        "system": false,
        "id": "1k539fmx",
        "name": "services",
        "type": "relation",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "collectionId": "3re1px1q6ymozve",
          "cascadeDelete": false,
          "minSelect": null,
          "maxSelect": null,
          "useTree": true,
          "filter": "",
          "displayFields": null
        }
      },
      {
        "system": false,
        "id": "oywbkpef",
        "name": "attachment",
        "type": "file",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "mimeTypes": [],
          "thumbs": [],
          "maxSelect": 1,
          "maxSize": 5242880,
          "protected": false
        }
      },
      {
        "system": false,
        "id": "iex0xpwz",
        "name": "publish",
        "type": "bool",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {}
      },
      {
        "system": false,
        "id": "n987vgrx",
        "name": "tags",
        "type": "relation",
        "required": false,
        "presentable": false,
        "unique": false,
        "options": {
          "collectionId": "e2akl58r78pmd0n",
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
      "CREATE UNIQUE INDEX `idx_eCsMVOu` ON `posts` (`slug`)"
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
      "prefix": "bai-viet",
      "tableDisplayFields": [
        "name",
        "image",
        "featured",
        "publish",
        "categories"
      ],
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
    "rearrange": {
      "layout": "full",
      "main": [
        {
          "fields": [
            {
              "h": 1,
              "id": "name",
              "w": 12,
              "x": 0,
              "y": 0
            },
            {
              "h": 1,
              "id": "description",
              "w": 12,
              "x": 0,
              "y": 1
            },
            {
              "h": 1,
              "id": "content",
              "w": 12,
              "x": 0,
              "y": 2
            },
            {
              "h": 1,
              "id": "image",
              "w": 12,
              "x": 0,
              "y": 3
            },
            {
              "h": 1,
              "id": "featured",
              "w": 12,
              "x": 0,
              "y": 4
            },
            {
              "h": 1,
              "id": "categories",
              "w": 12,
              "x": 0,
              "y": 5
            },
            {
              "h": 1,
              "id": "publish",
              "w": 12,
              "x": 0,
              "y": 6
            },
            {
              "h": 1,
              "id": "tags",
              "w": 12,
              "x": 0,
              "y": 7
            }
          ],
          "title": "Thông tin chung"
        },
        {
          "description": "Bài viết này có thuộc dịch vụ nào không?",
          "fields": [
            {
              "h": 1,
              "id": "services",
              "w": 12,
              "x": 0,
              "y": 0
            }
          ],
          "title": "Dịch vụ"
        },
        {
          "description": "File đính kèm muốn cho người dùng download",
          "fields": [
            {
              "h": 1,
              "id": "attachment",
              "w": 12,
              "x": 0,
              "y": 0
            }
          ],
          "title": "File đính kèm"
        }
      ],
      "sidebar": []
    }
  });

  return Dao(db).saveCollection(collection);
}, (db) => {
  const dao = new Dao(db);
  const collection = dao.findCollectionByNameOrId("szbgiml1smkwlzp");

  return dao.deleteCollection(collection);
})
