/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("8oevuhz2wiiazm6")

  collection.options = {
    "customFilters": [],
    "editableFields": null,
    "hiddenFields": [
      "order"
    ],
    "hook": {
      "enabled": false,
      "url": ""
    },
    "prefix": "tin-tuc",
    "tableDisplayFields": [],
    "useCaptcha": false,
    "useLocale": true,
    "useRelationTab": false,
    "useViewMode": false
  }

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "h8qobjmo",
    "name": "icon",
    "type": "media",
    "required": false,
    "presentable": false,
    "unique": false,
    "options": {
      "maxSelect": 1,
      "allowDuplicate": false
    }
  }))

  return dao.saveCollection(collection)
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("8oevuhz2wiiazm6")

  collection.options = {
    "customFilters": [],
    "editableFields": null,
    "hiddenFields": [
      "order"
    ],
    "prefix": "tin-tuc",
    "tableDisplayFields": [],
    "useCaptcha": false,
    "useLocale": true,
    "useRelationTab": false,
    "useViewMode": false
  }

  // remove
  collection.schema.removeField("h8qobjmo")

  return dao.saveCollection(collection)
})
