/** 同一站点下的装修页面共用此 IndexedDB 数据库。 */
const RESOURCE_DATABASE = 'decorate-pages-resources'

/** 上传文件及文件名、类型等元数据存放在此对象仓库。 */
const RESOURCE_STORE = 'files'

/** 写入装修快照的浏览器资源引用前缀，后接资源库记录 ID。 */
const RESOURCE_REFERENCE_PREFIX = 'resource:'

export function resourceReference(id) {
  return `${RESOURCE_REFERENCE_PREFIX}${id}`
}

export function isResourceReference(value) {
  return typeof value === 'string' && value.startsWith(RESOURCE_REFERENCE_PREFIX)
}

async function resourceTransaction(mode, operate) {
  const database = await new Promise((resolve, reject) => {
    const request = indexedDB.open(RESOURCE_DATABASE, 1)
    request.onupgradeneeded = () => {
      request.result.createObjectStore(RESOURCE_STORE, { keyPath: 'id', autoIncrement: true })
    }
    request.onerror = () => reject(request.error)
    request.onsuccess = () => resolve(request.result)
  })

  try {
    return await new Promise((resolve, reject) => {
      const transaction = database.transaction(RESOURCE_STORE, mode)
      const request = operate(transaction.objectStore(RESOURCE_STORE))
      transaction.oncomplete = () => resolve(request?.result)
      transaction.onabort = () => reject(transaction.error)
    })
  } finally {
    database.close()
  }
}

export function listResources() {
  return resourceTransaction('readonly', store => store.getAll())
}

export function readResource(reference) {
  return resourceTransaction('readonly', store => store.get(Number(reference.slice(RESOURCE_REFERENCE_PREFIX.length))))
}

export function uploadResources(files) {
  return resourceTransaction('readwrite', store => {
    for (const file of files) store.add({ file })
  })
}
