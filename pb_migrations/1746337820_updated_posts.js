/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("szbgiml1smkwlzp")

  collection.options = {
    "customFilters": [
      {
        "filter": "categories.parent ~ \"4i845qzb6n4atd5\"",
        "name": "Khám phá"
      }
    ],
    "editableFields": null,
    "hiddenFields": [],
    "hook": {
      "enabled": false,
      "url": ""
    },
    "prefix": "bai-viet",
    "tableDisplayFields": [
      "name",
      "image",
      "featured",
      "publish",
      "categories"
    ],
    "useCaptcha": false,
    "useLocale": true,
    "useRelationTab": false,
    "useViewMode": false
  }

  // update
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "3gqabvlb",
    "name": "content",
    "type": "editor",
    "required": true,
    "presentable": false,
    "unique": false,
    "options": {
      "convertUrls": false,
      "variables": null,
      "useNewEditor": true
    }
  }))

  return dao.saveCollection(collection)
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("szbgiml1smkwlzp")

  collection.options = {
    "customFilters": [
      {
        "filter": "categories.parent ~ \"4i845qzb6n4atd5\"",
        "name": "Khám phá"
      }
    ],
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
    "useLocale": true,
    "useRelationTab": false,
    "useViewMode": false
  }

  // update
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "3gqabvlb",
    "name": "content",
    "type": "editor",
    "required": true,
    "presentable": false,
    "unique": false,
    "options": {
      "convertUrls": false,
      "variables": null,
      "useNewEditor": false
    }
  }))

  return dao.saveCollection(collection)
})
