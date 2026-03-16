/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("dw9s29a6g311htk")

  collection.name = "translations"

  return dao.saveCollection(collection)
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("dw9s29a6g311htk")

  collection.name = "translates"

  return dao.saveCollection(collection)
})
