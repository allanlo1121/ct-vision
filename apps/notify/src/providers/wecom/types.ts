export type WecomMessage =
  | {
      msgtype: "text"
      text: {
        content: string
      }
    }
  | {
      msgtype: "markdown"
      markdown: {
        content: string
      }
    }
  | {
      msgtype: "textcard"
      textcard: {
        title: string
        description: string
        url: string
        btntxt?: string
      }
    }
  | {
      msgtype: "image"
      image: {
        media_id: string
      }
    }

export type WecomRecipient =
  | {
      touser: string
      toparty?: string
      totag?: string
    }
  | {
      touser?: string
      toparty: string
      totag?: string
    }
  | {
      touser?: string
      toparty?: string
      totag: string
    }

export type WecomSendInput = WecomRecipient &
  WecomMessage & {
    agentid?: number
    safe?: 0 | 1
    enable_id_trans?: 0 | 1
    enable_duplicate_check?: 0 | 1
    duplicate_check_interval?: number
  }