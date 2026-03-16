/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("ljpc0o6xw0hedr2")

  collection.name = "districts_tree"
  collection.indexes = [
    "CREATE UNIQUE INDEX `idx_qP0nnI0` ON `districts_tree` (`uid`)"
  ]

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "l0df9wff",
    "name": "order",
    "type": "number",
    "required": false,
    "presentable": false,
    "unique": false,
    "options": {
      "min": null,
      "max": null,
      "noDecimal": false
    }
  }))

  return dao.saveCollection(collection)
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("ljpc0o6xw0hedr2")

  collection.name = "districts"
  collection.indexes = [
    "CREATE UNIQUE INDEX `idx_qP0nnI0` ON `districts` (`uid`)"
  ]

  // remove
  collection.schema.removeField("l0df9wff")

  return dao.saveCollection(collection)
})
