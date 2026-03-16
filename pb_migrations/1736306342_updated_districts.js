/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("ljpc0o6xw0hedr2")

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "0rxi4qjx",
    "name": "english_name",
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
    "id": "a7gk7kkz",
    "name": "english_description",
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
  const collection = dao.findCollectionByNameOrId("ljpc0o6xw0hedr2")

  // remove
  collection.schema.removeField("0rxi4qjx")

  // remove
  collection.schema.removeField("a7gk7kkz")

  return dao.saveCollection(collection)
})
