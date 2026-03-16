/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("jtspkqgq9s4w2h4")

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "4liazhfi",
    "name": "partners_title",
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
  const collection = dao.findCollectionByNameOrId("jtspkqgq9s4w2h4")

  // remove
  collection.schema.removeField("4liazhfi")

  return dao.saveCollection(collection)
})
