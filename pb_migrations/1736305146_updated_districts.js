/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("ljpc0o6xw0hedr2")

  collection.indexes = [
    "CREATE UNIQUE INDEX `idx_qP0nnI0` ON `districts` (`uid`)"
  ]

  return dao.saveCollection(collection)
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("ljpc0o6xw0hedr2")

  collection.indexes = []

  return dao.saveCollection(collection)
})
