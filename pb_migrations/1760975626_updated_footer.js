/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("osseoee9vtzy3wd")

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "f41oshnw",
    "name": "subscribe_title",
    "type": "text",
    "required": false,
    "presentable": false,
    "unique": false,
    "options": {
      "min": null,
      "max": null,
      "pattern": ""
    }
  }))

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "4voimvau",
    "name": "subscribe_dest",
    "type": "text",
    "required": false,
    "presentable": false,
    "unique": false,
    "options": {
      "min": null,
      "max": null,
      "pattern": ""
    }
  }))

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "frtvicdm",
    "name": "copyright_right",
    "type": "text",
    "required": false,
    "presentable": false,
    "unique": false,
    "options": {
      "min": null,
      "max": null,
      "pattern": ""
    }
  }))

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "uxgmdlev",
    "name": "copyright_left",
    "type": "text",
    "required": false,
    "presentable": false,
    "unique": false,
    "options": {
      "min": null,
      "max": null,
      "pattern": ""
    }
  }))

  return dao.saveCollection(collection)
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("osseoee9vtzy3wd")

  // remove
  collection.schema.removeField("f41oshnw")

  // remove
  collection.schema.removeField("4voimvau")

  // remove
  collection.schema.removeField("frtvicdm")

  // remove
  collection.schema.removeField("uxgmdlev")

  return dao.saveCollection(collection)
})
