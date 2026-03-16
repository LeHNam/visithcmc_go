/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("h8qhj65u394pwwz")

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "4svgworu",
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
  }))

  return dao.saveCollection(collection)
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("h8qhj65u394pwwz")

  // remove
  collection.schema.removeField("4svgworu")

  return dao.saveCollection(collection)
})
