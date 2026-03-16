/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("t5m9b9697v76y46")

  // remove
  collection.schema.removeField("hawbeinj")

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "0ahk8mpd",
    "name": "address",
    "type": "address",
    "required": false,
    "presentable": false,
    "unique": false,
    "options": {}
  }))

  return dao.saveCollection(collection)
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("t5m9b9697v76y46")

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "hawbeinj",
    "name": "address",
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

  // remove
  collection.schema.removeField("0ahk8mpd")

  return dao.saveCollection(collection)
})
