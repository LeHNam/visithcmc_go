/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("jzsdtc4kqom4oit")

  collection.options = {
    "customFilters": null,
    "editableFields": null,
    "hiddenFields": [],
    "prefix": "",
    "tableDisplayFields": [],
    "useCaptcha": false,
    "useLocale": false,
    "useRelationTab": false,
    "useViewMode": false
  }

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "sonbm5pz",
    "name": "video",
    "type": "url",
    "required": false,
    "presentable": false,
    "unique": false,
    "options": {
      "exceptDomains": [],
      "onlyDomains": [],
      "prefix": ""
    }
  }))

  return dao.saveCollection(collection)
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("jzsdtc4kqom4oit")

  collection.options = {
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
  }

  // remove
  collection.schema.removeField("sonbm5pz")

  return dao.saveCollection(collection)
})
