/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("jw4ulcwsnkb9d70")

  // update
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "u57mnxdn",
    "name": "start_time",
    "type": "date",
    "required": true,
    "presentable": false,
    "unique": false,
    "options": {
      "min": "",
      "max": "",
      "unlimited": false
    }
  }))

  // update
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "dut2bmt5",
    "name": "end_time",
    "type": "date",
    "required": true,
    "presentable": false,
    "unique": false,
    "options": {
      "min": "",
      "max": "",
      "unlimited": false
    }
  }))

  return dao.saveCollection(collection)
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("jw4ulcwsnkb9d70")

  // update
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "u57mnxdn",
    "name": "start_time",
    "type": "date",
    "required": false,
    "presentable": false,
    "unique": false,
    "options": {
      "min": "",
      "max": "",
      "unlimited": false
    }
  }))

  // update
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "dut2bmt5",
    "name": "end_time",
    "type": "date",
    "required": false,
    "presentable": false,
    "unique": false,
    "options": {
      "min": "",
      "max": "",
      "unlimited": false
    }
  }))

  return dao.saveCollection(collection)
})
