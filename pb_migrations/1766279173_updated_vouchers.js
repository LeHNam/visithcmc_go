/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("t5m9b9697v76y46")

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "shplybv9",
    "name": "area",
    "type": "select",
    "required": false,
    "presentable": false,
    "unique": false,
    "options": {
      "maxSelect": 1,
      "values": [
        "Hà Nội",
        "TP.HCM",
        "Đà Nẵng"
      ]
    }
  }))

  return dao.saveCollection(collection)
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("t5m9b9697v76y46")

  // remove
  collection.schema.removeField("shplybv9")

  return dao.saveCollection(collection)
})
